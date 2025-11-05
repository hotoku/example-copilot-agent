import React, { useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import axios from "../api/client.js";
import { User, UsersResponse, Pagination as PaginationType } from "../types.js";

const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<PaginationType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchUsers = async (page: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get<UsersResponse>(
        `/users?page=${page}&limit=10`
      );
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch (err: any) {
      setError(err?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    page: number
  ) => {
    setCurrentPage(page);
  };

  if (loading)
    return (
      <Box display="flex" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  if (error) return <Alert severity="error">{error}</Alert>;
  if (users.length === 0) return <Alert severity="info">No users found</Alert>;

  return (
    <Box>
      {pagination && (
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="body2" color="text.secondary">
            {`${(pagination.currentPage - 1) * pagination.limit + 1}-${Math.min(
              pagination.currentPage * pagination.limit,
              pagination.totalUsers
            )} of ${pagination.totalUsers} users`}
          </Typography>
        </Box>
      )}

      <List>
        {users.map((u) => (
          <ListItem key={u.id} divider>
            <ListItemText primary={u.name} secondary={u.email} />
          </ListItem>
        ))}
      </List>

      {pagination && pagination.totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination
            count={pagination.totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            size="large"
          />
        </Box>
      )}
    </Box>
  );
};

export default UsersList;
